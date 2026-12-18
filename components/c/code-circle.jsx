import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd4cu32sh.css';
import '../../css/z/z8b7mjkdd.css';
import '../../css/u/uhvde7y9t.css';
import '../../css/z/zu0zy-baf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vd4cu32sh"/><path class="z8b7mjkdd"/><path class="uhvde7y9t"/><path class="zu0zy-baf"/></g>`,
		"fallback": "biskit:code-circle",
	});
}

export default Component;
