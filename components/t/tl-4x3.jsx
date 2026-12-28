import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a1td1gdnj.css';
import '../../css/p/po1qpacrn.css';
import '../../css/u/ui5q4dbbl.css';
import '../../css/b/bet-99b_k.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a1td1gdnj"/><path class="po1qpacrn"/><path class="ui5q4dbbl"/><path class="bet-99b_k"/>`,
		"fallback": "flag:tl-4x3",
	});
}

export default Component;
