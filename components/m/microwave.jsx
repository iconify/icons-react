import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/n/n_x6q_bkt.css';
import '../../css/r/rdh75ebwf.css';
import '../../css/a/ajbs2e4ny.css';
import '../../css/j/jkwmg1bmu.css';
import '../../css/k/k8fuf341a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="n_x6q_bkt"/><path class="rdh75ebwf"/><path class="ajbs2e4ny"/><path class="jkwmg1bmu"/><path class="k8fuf341a"/></g>`,
		"fallback": "biskit:microwave",
	});
}

export default Component;
