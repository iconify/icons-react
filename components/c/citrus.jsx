import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xnbmjr31m.css';
import '../../css/u/u167hdbuz.css';
import '../../css/f/fc8iuvbyz.css';
import '../../css/p/puvjwgodk.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="xnbmjr31m"/><path class="u167hdbuz"/><path class="fc8iuvbyz wm-k"/><path class="puvjwgodk wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:citrus",
	});
}

export default Component;
