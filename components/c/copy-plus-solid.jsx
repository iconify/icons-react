import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/o/o-2l7-xcf.css';
import '../../css/t/txfeqhb9y.css';
import '../../css/h/heh45x37b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="o-2l7-xcf"/><path class="txfeqhb9y wm-a"/><path class="heh45x37b wm-s"/></g>`,
		"fallback": "withicons:copy-plus-solid",
	});
}

export default Component;
