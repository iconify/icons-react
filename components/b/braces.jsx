import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/c/c7vuu2b2q.css';
import '../../css/k/k43r6ilki.css';
import '../../css/u/u-nuvd15p.css';
import '../../css/b/baolcjriq.css';
import '../../css/f/f7duh894v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="c7vuu2b2q"/><path class="k43r6ilki"/><path class="u-nuvd15p"/><path class="baolcjriq"/><path class="f7duh894v"/></g>`,
		"fallback": "biskit:braces",
	});
}

export default Component;
