import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xs0gxybsi.css';
import '../../css/x/x3715mbfr.css';
import '../../css/c/cu9zrmbzi.css';
import '../../css/d/dc_3j87-t.css';
import '../../css/q/qsn7t9b9q.css';
import '../../css/u/uvbcjj8is.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xs0gxybsi"/><path class="x3715mbfr"/><path class="cu9zrmbzi"/><path class="dc_3j87-t"/><path class="qsn7t9b9q"/><path class="uvbcjj8is"/></g>`,
		"fallback": "biskit:microphone-off-2",
	});
}

export default Component;
