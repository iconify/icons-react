import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/ve18n9sfg.css';
import '../../css/d/dwyc1ouys.css';
import '../../css/w/wdwwrzq5a.css';
import '../../css/a/am7e-zb7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ve18n9sfg"/><path class="dwyc1ouys"/><path class="wdwwrzq5a"/><path class="am7e-zb7u"/></g>`,
		"fallback": "nodo:backup-clock",
	});
}

export default Component;
