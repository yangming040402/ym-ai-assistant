<template>
  <el-form :model="formData" ref="fuleFormRef">
    <el-row :gutter="24">
      <template v-for="item in formItemsAttr" :key="item.prop">
        <el-col v-bind="item.col">
          <el-form-item :label="item.label" :prop="item.prop">
            <component 
              v-model="formData[item.prop]" 
              :is="isComp(item.comp)"
              :placeholder="item.placeholder"
              clearable
            >
              <template v-if="item.comp === 'select'">
                <el-option label="全部" value="" />
                <el-option
                  v-for="option in item.options"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </template>
            </component>
          </el-form-item>
        </el-col>
      </template>
    </el-row>
    <el-row>
      <el-button type="primary" @click="handleSearch">查询</el-button>
      <el-button @click="handleReset(fuleFormRef)">重置</el-button>
    </el-row>
  </el-form>
</template>
<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  formItems: {
    type: Array,
    default: () => [],
  },
})
const emit = defineEmits(['search'])
const formItemsAttr = computed(() => {
  const { formItems } = props
  formItems.forEach((item) => {
    item.col = { xs: 24, sm: 12, md: 8, lg: 6, xl: 6 }
  })
  return formItems
})
// 定义表单数据
const fuleFormRef = ref()
const formData = ref({})
const isComp = (comp) => {
  return {
    input: 'el-input',
    select: 'el-select',
  }[comp]
}
// 处理查询
const handleSearch = () => {
  emit('search', formData)
}
// 处理重置
const handleReset = (formEl) => {
  if (!formEl) return
  formEl.resetFields()
  emit('search', formData)
}
</script>
