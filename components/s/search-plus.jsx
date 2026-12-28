import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ajb_sleao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ajb_sleao"/>`,
		"fallback": "vadivam:search-plus",
	});
}

export default Component;
