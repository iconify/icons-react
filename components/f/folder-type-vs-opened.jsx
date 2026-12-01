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
		"content": `<style>.e59sdcbsb {
  fill: var(--svg-color--d59dff, #d59dff);
  d: path("M29.899 13.565V25.6a.86.86 0 0 1-.386.72l-5.157 3.443a.86.86 0 0 0 .377-.72V10.13a.87.87 0 0 0-.394-.72l5.174 3.445a.87.87 0 0 1 .386.71");
}

.hnmit4b6u {
  fill: var(--svg-color--7252aa, #7252aa);
  d: path("M29.513 12.854a.86.86 0 0 0-1.07.094l-.06.06l-14.17 13.586l-.06.06a.86.86 0 0 1-1.114.069l-3.435-2.579a.857.857 0 0 0 1.165-.128c4.155-4.806 8.293-9.63 12.439-14.444a.86.86 0 0 1 .66-.3a.8.8 0 0 1 .47.138z");
}

.lo9io1bdl {
  fill: var(--svg-color--c67bdb, #c67bdb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ly05n4b1c {
  fill: var(--svg-color--ae7fe2, #ae7fe2);
  d: path("m29.522 26.32l-5.166 3.444a.87.87 0 0 1-1.131-.154L10.778 15.158a.857.857 0 0 0-1.174-.129l3.444-2.578a.86.86 0 0 1 .514-.171c.223 0 .437.085.6.24l.05.06l14.17 13.586l.06.06a.86.86 0 0 0 1.071.094z");
}

.nqou_eiug {
  fill: var(--svg-color--5e438f, #5e438f);
  d: path("m13.04 26.723l-3.436-2.579a.86.86 0 0 1-.343-.685v-7.744a.86.86 0 0 1 .343-.686l3.435-2.578a.77.77 0 0 0-.231.685v12.902a.78.78 0 0 0 .231.685");
}

.op6sdwqvx {
  fill: var(--svg-color--c67bdb, #c67bdb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="op6sdwqvx"/><path class="lo9io1bdl"/><path class="nqou_eiug"/><path class="hnmit4b6u"/><path class="ly05n4b1c"/><path class="e59sdcbsb"/>`,
		"fallback": "vscode-icons:folder-type-vs-opened",
	});
}

export default Component;
