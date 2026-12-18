import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2s9fgtrk.css';
import '../../css/m/mdkdy8iqk.css';
import '../../css/a/ax358nb-b.css';
import '../../css/e/e0t-cobio.css';
import '../../css/s/s16ea2bka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o2s9fgtrk"/><path class="mdkdy8iqk"/><path class="ax358nb-b"/><path class="e0t-cobio"/><path class="s16ea2bka"/></g>`,
		"fallback": "biskit:masks",
	});
}

export default Component;
