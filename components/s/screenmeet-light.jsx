import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vz8dt9ybv.css';
import '../../css/l/lf2qgm4qt.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vz8dt9ybv"/><path class="lf2qgm4qt"/>`,
		"fallback": "selfhst:screenmeet-light",
	});
}

export default Component;
