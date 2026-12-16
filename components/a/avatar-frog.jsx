import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o96e-ac1p.css';
import '../../css/e/ecx36p-4m.css';
import '../../css/u/ul4lp4b0p.css';
import '../../css/g/ggybaebrw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o96e-ac1p wm-k"/><path class="ecx36p-4m wm-k"/><path class="ul4lp4b0p wm-k"/><path class="ggybaebrw wm-k"/>`,
		"fallback": "withicons-bauhaus:avatar-frog",
	});
}

export default Component;
