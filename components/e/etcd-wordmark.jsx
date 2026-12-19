import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/brm5htk_m.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="brm5htk_m"/>`,
		"fallback": "devicon-plain:etcd-wordmark",
	});
}

export default Component;
