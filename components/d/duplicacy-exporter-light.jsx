import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ez6rd0coq.css';
import '../../css/r/rexhl7p_k.css';
import '../../css/q/qlxbqgank.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ez6rd0coq"/><path class="rexhl7p_k"/><path class="qlxbqgank"/>`,
		"fallback": "selfhst:duplicacy-exporter-light",
	});
}

export default Component;
