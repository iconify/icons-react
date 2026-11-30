import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cm-bo6hlv.css';
import '../../css/a/ai-okc2uc.css';
import '../../css/h/hnzshmbtp.css';
import '../../css/d/dl2qaf8qv.css';
import '../../css/l/laoa0cbxi.css';
import '../../css/g/gnpj2gcot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGfWJyocRU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cm-bo6hlv"/><path class="ai-okc2uc"/><path class="hnzshmbtp"/></mask><g mask="url(#SVGfWJyocRU)"><path class="dl2qaf8qv"/></g><path class="laoa0cbxi"/><path class="gnpj2gcot"/></g>`,
		"fallback": "kineticons:church-filled",
	});
}

export default Component;
