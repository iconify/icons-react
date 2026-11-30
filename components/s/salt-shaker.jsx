import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/o/ogzet-bve.css';
import '../../css/m/m_vk65jtr.css';
import '../../css/o/o9normb5v.css';
import '../../css/i/i2z_ikvmg.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGlzO2geLM" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ogzet-bve"/></mask><mask id="SVGVIrdDcHl" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="m_vk65jtr"/></mask></defs><g mask="url(#SVGVIrdDcHl)"><g mask="url(#SVGlzO2geLM)"><path class="o9normb5v"/></g></g><path class="i2z_ikvmg"/></g>`,
		"fallback": "kubai-duotone:salt-shaker",
	});
}

export default Component;
