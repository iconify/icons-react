import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/j/jz9f6_srw.css';
import '../../css/q/qcp080uhr.css';
import '../../css/a/a16dtdb5z.css';
import '../../css/a/a8fzsib2m.css';
import '../../css/l/lfxzicbjk.css';
import '../../css/g/guzq-vbos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="jz9f6_srw"/><path class="qcp080uhr"/><path class="a16dtdb5z"/><path class="a8fzsib2m"/><path class="lfxzicbjk"/><path class="guzq-vbos"/></g>`,
		"fallback": "biskit:list",
	});
}

export default Component;
