import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/n7hf31buy.css';
import '../../css/d/da0v6yu7c.css';
import '../../css/t/tks69_bkw.css';
import '../../css/x/x5gacrboz.css';
import '../../css/w/w9xvn6m0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="n7hf31buy"/><path class="da0v6yu7c"/><path class="tks69_bkw wm-shine"/><path class="wm-k x5gacrboz"/><path class="w9xvn6m0b wm-a"/></g>`,
		"fallback": "withicons-kawaii:piano",
	});
}

export default Component;
