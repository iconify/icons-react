import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sexa75b4i.css';
import '../../css/i/i5m6onage.css';
import '../../css/n/n97d7xeyd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sexa75b4i"/><path class="i5m6onage"/><path class="n97d7xeyd"/></g>`,
		"fallback": "biskit:call-incoming",
	});
}

export default Component;
