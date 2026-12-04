import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vj5d4g0nl.css';
import '../../css/z/zjdpi9_uh.css';
import '../../css/n/nn74qacmw.css';
import '../../css/t/t7qb-39rw.css';
import '../../css/i/i28da2bqr.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vj5d4g0nl"/><path class="zjdpi9_uh"/><path class="nn74qacmw"/><path class="t7qb-39rw"/><path class="i28da2bqr"/>`,
		"fallback": "devicon:gstreamer-wordmark",
	});
}

export default Component;
