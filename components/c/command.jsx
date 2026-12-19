import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmvx9bbmd.css';
import '../../css/k/k_pyrq3fk.css';
import '../../css/l/liz63bcra.css';
import '../../css/z/z0lsbhbsx.css';
import '../../css/h/h33ktjjse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xmvx9bbmd"/><path class="k_pyrq3fk"/><path class="liz63bcra"/><path class="z0lsbhbsx"/><path class="h33ktjjse"/></g>`,
		"fallback": "fmicon:command",
	});
}

export default Component;
