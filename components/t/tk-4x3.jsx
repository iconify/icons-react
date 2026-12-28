import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tu404jbxe.css';
import '../../css/x/x818zibzz.css';
import '../../css/s/sgvdsmbdc.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tu404jbxe"/><path class="x818zibzz"/><path class="sgvdsmbdc"/>`,
		"fallback": "flag:tk-4x3",
	});
}

export default Component;
