import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z0ncn7p3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z0ncn7p3d"/>`,
		"fallback": "biskit:chevron-down-small",
	});
}

export default Component;
