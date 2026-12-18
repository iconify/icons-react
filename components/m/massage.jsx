import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iuov4ublb.css';
import '../../css/j/jju39-bhg.css';
import '../../css/v/vp3casfyr.css';
import '../../css/n/nsms6nf-d.css';
import '../../css/e/ee27_-hki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iuov4ublb"/><circle class="jju39-bhg"/><rect class="vp3casfyr"/><rect class="nsms6nf-d"/><path class="ee27_-hki"/></g>`,
		"fallback": "nodo:massage",
	});
}

export default Component;
