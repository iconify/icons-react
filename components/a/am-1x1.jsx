import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ovpuaib0v.css';
import '../../css/g/gteucybjy.css';
import '../../css/m/m7z06s_0u.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ovpuaib0v"/><path class="gteucybjy"/><path class="m7z06s_0u"/>`,
		"fallback": "flag:am-1x1",
	});
}

export default Component;
