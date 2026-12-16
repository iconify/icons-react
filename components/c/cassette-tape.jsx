import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qs30b4b9g.css';
import '../../css/v/vkgg09bpx.css';
import '../../css/e/euj49csjz.css';
import '../../css/r/rpkqq0bfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="qs30b4b9g"/><path class="vkgg09bpx wm-shine"/><path class="euj49csjz wm-k"/><path class="rpkqq0bfq wm-a"/></g>`,
		"fallback": "withicons-kawaii:cassette-tape",
	});
}

export default Component;
