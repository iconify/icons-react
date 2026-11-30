import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kml22db6u.css';
import '../../css/m/muk7ht8ah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kml22db6u"/><path class="muk7ht8ah"/></g>`,
		"fallback": "kubai-line:droplets",
	});
}

export default Component;
