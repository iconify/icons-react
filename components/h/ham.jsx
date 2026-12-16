import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mat10lbur.css';
import '../../css/n/nn1vofnlb.css';
import '../../css/i/i4-okgbuy.css';
import '../../css/j/j14v8mbeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mat10lbur wm-k"/><path class="nn1vofnlb wm-k"/><path class="i4-okgbuy wm-k"/><path class="j14v8mbeb wm-a"/>`,
		"fallback": "withicons-bauhaus:ham",
	});
}

export default Component;
