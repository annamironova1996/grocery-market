import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { sortOptions } from '@/constants/sort-options';

export function SortOptions() {
    return (
        <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-medium md:text-3xl">Все продукты</h2>
            <Select items={sortOptions}>
                <SelectTrigger className="w-full max-w-48">
                    <SelectValue placeholder="Сортировать по" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {sortOptions.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    );
}
