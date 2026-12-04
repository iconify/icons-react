import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vgqh9qb9o.css';
import '../../css/z/zie2xgb9x.css';
import '../../css/i/i5i7qukic.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vgqh9qb9o"/><path class="zie2xgb9x"/><path class="i5i7qukic"/>`,
		"fallback": "devicon:dapr-wordmark",
	});
}

export default Component;
