import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kfk-84btb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kfk-84btb"/>`,
		"fallback": "iconaut:supabase-solid",
	});
}

export default Component;
