import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m85aayaew.css';
import '../../css/m/mth_jkjsy.css';
import '../../css/n/n00y0ubog.css';
import '../../css/i/iiyyxde2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m85aayaew"/><path class="mth_jkjsy"/><path class="n00y0ubog"/><path class="iiyyxde2g"/></g>`,
		"fallback": "biskit:document-2",
	});
}

export default Component;
