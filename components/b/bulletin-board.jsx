import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y1fdzvbxq.css';
import '../../css/t/t8ezzpbbu.css';
import '../../css/h/hrflyqh8w.css';
import '../../css/b/bf2oydnmf.css';
import '../../css/w/wk0rpfebq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y1fdzvbxq"/><rect class="t8ezzpbbu"/><path class="hrflyqh8w"/><circle class="bf2oydnmf"/><circle class="wk0rpfebq"/></g>`,
		"fallback": "nodo:bulletin-board",
	});
}

export default Component;
