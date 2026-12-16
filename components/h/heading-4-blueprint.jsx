import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/o/o7qessbxp.css';
import '../../css/u/u9lvkbbnl.css';
import '../../css/e/ebnjqtb0n.css';
import '../../css/x/xa3jgydgh.css';
import '../../css/e/ekomwenfz.css';
import '../../css/j/jatftcb2m.css';
import '../../css/d/dg0tgysee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="o7qessbxp wm-deco"/><path class="u9lvkbbnl wm-deco"/><path class="ebnjqtb0n wm-k"/><path class="wm-a xa3jgydgh"/><path class="ekomwenfz wm-s"/><path class="jatftcb2m wm-k"/><path class="dg0tgysee wm-s"/></g>`,
		"fallback": "withicons:heading-4-blueprint",
	});
}

export default Component;
