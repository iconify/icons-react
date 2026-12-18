import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h3xfv2dgd.css';
import '../../css/z/zk19u0bsd.css';
import '../../css/b/bt7v1bbzz.css';
import '../../css/l/lvaylwpxr.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h3xfv2dgd"/><path class="zk19u0bsd"/><path class="bt7v1bbzz"/><path class="lvaylwpxr"/>`,
		"fallback": "devicon:kcl",
	});
}

export default Component;
