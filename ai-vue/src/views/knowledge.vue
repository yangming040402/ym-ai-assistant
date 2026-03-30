<template>
  <div>
    <PageHead title="知识文章">
      <template #bottons>
        <el-button @click="handleEdit({})" type="primary">新增</el-button>
      </template>
    </PageHead>
    <TableSearch :formItems="formItems" @search="handleSearch" />
    <el-table :data="tableData" style="width: 100%; margin-top: 25px">
      <el-table-column label="文章标题" fixed="left">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-icon><timer /></el-icon>
            <span>{{ scope.row.title }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="分类" width="200px">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-icon><timer /></el-icon>
            <span>{{ categoryMap[scope.row.categoryId] }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="authorName" label="作者" width="150" />
      <el-table-column prop="readCount" label="阅读量" width="150" />
      <el-table-column prop="updatedAt" label="发布时间" width="150" />
      <el-table-column label="操作" width="240px" fixed="right">
        <template #default="scope">
          <el-button @click="handleEdit(scope.row)" text type="primary">编辑</el-button>
          <el-button
            v-if="scope.row.status === 0 || scope.row.status === 2"
            @click="handlePublish(scope.row)"
            text
            type="success"
            >发布</el-button
          >
          <el-button
            v-if="scope.row.status === 1"
            @click="handleUnpublish(scope.row)"
            text
            type="warning"
            >下线</el-button
          >
          <el-button @click="handleDelete(scope.row)" text type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      style="margin-top: 25px"
      :page-size="pagination.size"
      layout="prev, pager, next"
      :total="pagination.total"
      @change="handleChange"
    />
    <ArticleDialog
      v-model:modelValue="dialogVisible"
      :categories="categories"
      @success="handleSuccess"
      :article="currentArticle"
    />
  </div>
</template>
<script setup>
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import {
  categoryTree,
  getArticleDetail,
  articlePage,
  changeArticleStatus,
  deleteArticle,
} from '@/api/admin'
import { onMounted, reactive, ref } from 'vue'
import ArticleDialog from '@/components/ArticleDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
const formItems = [
  { comp: 'input', label: '文章标题', prop: 'title', placeholder: '请输入文章标题' },
  { comp: 'select', prop: 'categoryId', label: '分类', placeholder: '请选择分类' },
  {
    comp: 'select',
    prop: 'status',
    label: '状态',
    placeholder: '请选择状态',
    options: [
      { label: '草稿', value: '0' },
      { label: '已发布', value: '1' },
      { label: '已下线', value: '2' },
    ],
  },
]
const tableData = ref([])
//分页参数
const pagination = reactive({
  currentPage: 1,
  size: 10,
  total: 0,
})
const handleSearch = async (formData) => {
  console.log(formData, '查询参数')
  const params = {
    ...pagination,
    ...formData,
  }
  const { records, total } = await articlePage(params)
  tableData.value = records
  pagination.total = total
}
//分页切换
const handleChange = (page) => {
  pagination.currentPage = page
  handleSearch()
}
const categoryMap = reactive({})
const categories = ref([])
//新增和编辑文章弹窗
const dialogVisible = ref(false)
const handleSuccess = () => {
  dialogVisible.value = false
  //刷新列表
  handleSearch()
}
const currentArticle = ref(null)
const handleEdit = (row) => {
  if (!row.id) {
    currentArticle.value = null
    dialogVisible.value = true
  } else {
    getArticleDetail(row.id).then((res) => {
      currentArticle.value = res
      dialogVisible.value = true
    })
  }
}

//发布
const handlePublish = (row) => {
  ElMessageBox.confirm(`确认发布${row.title}吗？`, '确认', {
    confirmButtonText: '确认发布',
    cancelButtonText: '取消',
    type: 'info',
  }).then(() => {
    // 发布文章
    changeArticleStatus(row.id, {
      status: '1',
    }).then((res) => {
      ElMessage.success('发布成功')
      handleSearch()
    })
  })
}
//下线
const handleUnpublish = (row) => {
  ElMessageBox.confirm(`确认下线${row.title}吗？`, '确认', {
    confirmButtonText: '确认下线',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    // 下线文章
    changeArticleStatus(row.id, {
      status: '2',
    }).then((res) => {
      ElMessage.success('下线成功')
      handleSearch()
    })
  })
}
//删除
const handleDelete = (row) => {
  ElMessageBox.confirm(`确认删除${row.title}吗？`, '确认', {
    confirmButtonText: '确认删除',
    cancelButtonText: '取消',
    type: 'danger',
  }).then(() => {
    // 删除文章
    deleteArticle(row.id).then((res) => {
      ElMessage.success('删除成功')
      handleSearch()
    })
  })
}
onMounted(async () => {
  const data = await categoryTree()

  categories.value = data.map((item) => {
    categoryMap[item.id] = item.categoryName
    return {
      label: item.categoryName,
      value: item.id,
    }
  })
  formItems[1].options = categories.value
  handleSearch()
})
</script>
