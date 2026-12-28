import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tqymilbxi.css';
import '../../css/r/rvh6aybkz.css';
import '../../css/d/dulxq9ove.css';
import '../../css/m/m5m8bb08g.css';
import '../../css/n/nj-pxabbe.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<linearGradient id="SVGWLsgpbol" x1="-960.801" x2="-960.801" y1="1277.555" y2="1132.477" gradientTransform="matrix(3.52914 0 0 -3.52914 3646.8 4508.67)" gradientUnits="userSpaceOnUse"><stop offset="0" class="tqymilbxi"/><stop offset=".22" class="rvh6aybkz"/><stop offset="1" class="dulxq9ove"/></linearGradient><path fill="url(#SVGWLsgpbol)" class="m5m8bb08g"/><path class="nj-pxabbe"/>`,
		"fallback": "selfhst:apple-carplay",
	});
}

export default Component;
