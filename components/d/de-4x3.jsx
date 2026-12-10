import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xrlyonb5e.css';
import '../../css/c/c8caqzgai.css';
import '../../css/l/l5vc6xb-k.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xrlyonb5e"/><path class="c8caqzgai"/><path class="l5vc6xb-k"/>`,
		"fallback": "flag:de-4x3",
	});
}

export default Component;
