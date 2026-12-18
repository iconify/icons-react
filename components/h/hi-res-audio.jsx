import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/p/pggpt2oen.css';
import '../../css/g/gmw0bq6mt.css';
import '../../css/x/x5_e3fbbk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><path class="pggpt2oen"/><circle class="gmw0bq6mt"/><path class="x5_e3fbbk"/></g>`,
		"fallback": "nodo:hi-res-audio",
	});
}

export default Component;
