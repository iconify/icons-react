import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zhh28qcte.css';
import '../../css/c/cmo83vbzh.css';
import '../../css/b/b9niqcb_h.css';
import '../../css/r/rk25ntxjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wm-k zhh28qcte"/><path class="cmo83vbzh wm-a"/><path class="b9niqcb_h wm-k"/><circle class="rk25ntxjq wm-k"/></g>`,
		"fallback": "withicons:pinata-duo",
	});
}

export default Component;
