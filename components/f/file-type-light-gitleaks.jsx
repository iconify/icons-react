import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.e7k-glbco {
  d: path("M14.17 5.87h.53l3.13 6.46h-.53z");
}

.gnoxdsb7o {
  stroke-width: var(--svg-stroke-width--2-5px, 2.5px);
}

.h6hs2xbsk {
  cx: 89.6px;
  cy: 137.7px;
  r: 8.8px;
}

.njfdkhbvf {
  fill: none;
  stroke: var(--svg-color--000, #000);
  stroke-width: var(--svg-stroke-width--3px, 3px);
}

.pzn8y-rhp {
  d: path("M80.5 20.4H47.9v155.3h31.4M98.5 20.4h74.4v155.3h-72.8M89.6 36.5v80.9");
}

.qlf9p-bmj {
  stroke-dasharray: 4.4 7.4;
  d: path("M122.5 120.7v29m5.1-23.1v29m5-34.9v29m5.1-23.1v29");
}

.ug14i4bzq {
  cx: 89.6px;
  cy: 21.1px;
  r: 8.8px;
}

.xs22y2bce {
  cx: 131.3px;
  cy: 98.9px;
  r: 8.8px;
}
</style><g transform="translate(-.86 .31)scale(.15271)" class="njfdkhbvf"><path class="pzn8y-rhp"/><g class="gnoxdsb7o"><circle class="ug14i4bzq"/><circle class="xs22y2bce"/><circle class="h6hs2xbsk"/></g><path id="SVGvO2aedgT" class="qlf9p-bmj"/><use x="-41.7" y="38.8" href="#SVGvO2aedgT"/></g><path class="e7k-glbco"/>`,
		"fallback": "vscode-icons:file-type-light-gitleaks",
	});
}

export default Component;
