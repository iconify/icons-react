import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/m/mkq3w7btj.css';
import '../../css/t/twnyl4p5m.css';
import '../../css/t/tv943llam.css';
import '../../css/o/o9i7vxote.css';
import '../../css/z/zktlexsvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="mkq3w7btj"/><path class="twnyl4p5m"/><path class="tv943llam"/><path class="o9i7vxote"/><path class="zktlexsvz"/></g>`,
		"fallback": "withicons-retro:folder-heart",
	});
}

export default Component;
