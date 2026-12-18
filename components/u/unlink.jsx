import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd9jm-zad.css';
import '../../css/e/ekvk13qsi.css';
import '../../css/i/i-pwckbhs.css';
import '../../css/v/vkxt1uaxb.css';
import '../../css/j/j00zqdb0g.css';
import '../../css/m/mv9ychb2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vd9jm-zad"/><path class="ekvk13qsi"/><path class="i-pwckbhs"/><path class="vkxt1uaxb"/><path class="j00zqdb0g"/><path class="mv9ychb2o"/></g>`,
		"fallback": "biskit:unlink",
	});
}

export default Component;
