import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/x/xb0cavbvh.css';
import '../../css/v/v1qz4mb6u.css';
import '../../css/a/aqt7tibik.css';
import '../../css/m/mv-tm84ck.css';
import '../../css/t/tdk7msbjp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="xb0cavbvh"/><path class="v1qz4mb6u"/><path class="aqt7tibik"/><path class="mv-tm84ck"/><path class="tdk7msbjp"/></g>`,
		"fallback": "biskit:magic-wand",
	});
}

export default Component;
