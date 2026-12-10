import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kyofsv9fb.css';
import '../../css/j/jqa_6fb5k.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kyofsv9fb"/><path class="jqa_6fb5k"/>`,
		"fallback": "selfhst:bitgauge-light",
	});
}

export default Component;
