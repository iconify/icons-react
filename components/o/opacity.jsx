import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/i/i79muhbwr.css';
import '../../css/l/l5ro1cbif.css';
import '../../css/i/if0330wvx.css';
import '../../css/y/yqvqdvrpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="12" x2="12" y1="3" y2="21"/><rect class="i79muhbwr"/><rect class="l5ro1cbif"/><rect class="if0330wvx"/><rect class="yqvqdvrpj"/></g>`,
		"fallback": "nodo:opacity",
	});
}

export default Component;
