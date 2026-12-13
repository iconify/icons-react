import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ufvs70pyi.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ufvs70pyi"/>`,
		"fallback": "devicon-plain:jellyfin-wordmark",
	});
}

export default Component;
