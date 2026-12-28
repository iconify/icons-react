import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exiknq9cn.css';
import '../../css/x/x9bpue5os.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="exiknq9cn"/><path class="x9bpue5os"/>`,
		"fallback": "selfhst:issued",
	});
}

export default Component;
