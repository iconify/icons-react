import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ugrehebes.css';
import '../../css/g/g2mwnfb5d.css';
import '../../css/a/abo7geoua.css';
import '../../css/v/vgd79abqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ugrehebes"/><path class="g2mwnfb5d"/><path class="abo7geoua"/><path class="vgd79abqp"/></g>`,
		"fallback": "biskit:balloon",
	});
}

export default Component;
