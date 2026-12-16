import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/n/n3m12qsxu.css';
import '../../css/y/ym-ptpbki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="n3m12qsxu"/><path class="wm-a ym-ptpbki"/></g>`,
		"fallback": "withicons:sun-snow-solid",
	});
}

export default Component;
