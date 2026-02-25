<template>
    <h1 class="text-center text-danger">Quản lý điện thoại</h1>

    <br>
    <br>
    <a-table :dataSource="dsDienThoai" :columns="columns" :pagination="false">
        <template #bodyCell="{column, record}">
            <a-button v-if="column.key === 'act'" type="link" @click="console.log(record)">Detail</a-button>
            <!-- @click="console.log(record   chỉ là để testtrong console xem có gửi đc dữ liệu của dòng đó ko th -->
        </template>
    </a-table>
</template>

<script setup>
import { reactive } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter;

const dienthoai = reactive({
    id: -1, ten: '', hang: 'SamSung', dungLuong: '256GB', gia: 0
})

const dsDienThoai = reactive([{
    id: 1, ten: 'Hú hú khẹc khẹc', hang: 'SamSung', dungLuong: '256GB', gia: 10000000
}])

const columns = [
    {
        title: 'ID',
        dataIndex: 'id',
        customRender: ({ record, index }) => {
            return index + 1
        }
    },
    {
        title: 'Tên',
        dataIndex: 'ten'
    },
    {
        title: 'Hãng',
        dataIndex: 'hang'
    },
    {
        title: 'Dung lượng',
        dataIndex: 'dungLuong'
    },
    {
        title: 'Giá',
        dataIndex: 'gia'
    },
    {
        title: 'Hành động',
        key: 'act'
    },

]
</script>