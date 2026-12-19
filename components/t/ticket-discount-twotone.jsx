import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgxyo_gfx.css';
import '../../css/u/uef-92bfw.css';
import '../../css/g/gavzipomq.css';
import '../../css/r/rnkgo4jyb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qgxyo_gfx"/><path class="uef-92bfw"/><path class="gavzipomq"/><path class="rnkgo4jyb"/></g>`,
		"fallback": "fmicon:ticket-discount-twotone",
	});
}

export default Component;
