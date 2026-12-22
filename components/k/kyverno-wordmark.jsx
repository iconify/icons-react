import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rsajvmota.css';
import '../../css/i/iniiiubac.css';
import '../../css/o/o15soigdc.css';
import '../../css/m/mh1vkfbzs.css';
import '../../css/d/dv6tzcboj.css';
import '../../css/a/aup5ofb6s.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rsajvmota"/><path class="iniiiubac"/><path class="o15soigdc"/><path class="mh1vkfbzs"/><path class="dv6tzcboj"/><path class="aup5ofb6s"/>`,
		"fallback": "devicon:kyverno-wordmark",
	});
}

export default Component;
