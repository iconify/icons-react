import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/urw3j7l7l.css';
import '../../css/m/mant9eb2s.css';
import '../../css/r/rvo5hlc8u.css';
import '../../css/v/vddmzxb5j.css';
import '../../css/v/v8r6huhyg.css';
import '../../css/d/dr5ggke9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="urw3j7l7l"/><path class="mant9eb2s"/><path class="rvo5hlc8u wm-shine"/><path class="vddmzxb5j wm-k"/><path class="v8r6huhyg wm-a"/><path class="dr5ggke9a wm-s"/></g>`,
		"fallback": "withicons-kawaii:image-down",
	});
}

export default Component;
