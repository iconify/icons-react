import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vqada8h-s.css';
import '../../css/m/maypgpb1e.css';
import '../../css/t/t-007b-3c.css';
import '../../css/f/fx38fz2eg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vqada8h-s"/><path class="maypgpb1e"/><path class="t-007b-3c"/><path class="fx38fz2eg"/></g>`,
		"fallback": "fmicon:book",
	});
}

export default Component;
