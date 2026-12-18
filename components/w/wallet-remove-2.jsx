import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/durfkfm1u.css';
import '../../css/i/iwg2zqbsa.css';
import '../../css/u/upiwmibxp.css';
import '../../css/y/y9s-a0xka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="durfkfm1u"/><path class="iwg2zqbsa"/><path class="upiwmibxp"/><path class="y9s-a0xka"/></g>`,
		"fallback": "biskit:wallet-remove-2",
	});
}

export default Component;
