import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/te7df1bse.css';
import '../../css/z/z-0200b-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="te7df1bse"/><path class="z-0200b-u"/>`,
		"fallback": "lucide-extended:rows-2-plus-top-filled",
	});
}

export default Component;
