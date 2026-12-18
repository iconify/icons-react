import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ngscdw6ji.css';
import '../../css/a/a-eszjl4b.css';
import '../../css/t/tkcqj95dn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ngscdw6ji"/><path class="a-eszjl4b"/><path class="tkcqj95dn"/></g>`,
		"fallback": "biskit:user-minus",
	});
}

export default Component;
