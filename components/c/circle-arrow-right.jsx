import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bff72ubqx.css';
import '../../css/h/hnqbfgbcj.css';
import '../../css/z/zvorunf1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="bff72ubqx"/><path class="hnqbfgbcj"/><path class="zvorunf1n"/></g>`,
		"fallback": "matita:circle-arrow-right",
	});
}

export default Component;
