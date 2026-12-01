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
		"content": `<style>.d0hfam83t {
  d: path("M27.807 22.953a2.472 2.472 0 1 1-.905-3.373a2.47 2.47 0 0 1 .905 3.373M8.109 11.58a2.472 2.472 0 1 1-.905-3.373a2.47 2.47 0 0 1 .905 3.373M3.837 22.953a2.472 2.472 0 1 1 3.373.905a2.47 2.47 0 0 1-3.373-.905M23.535 11.58a2.472 2.472 0 1 1 3.373.905a2.47 2.47 0 0 1-3.373-.905m-7.713 18.294a2.472 2.472 0 1 1 2.472-2.472a2.465 2.465 0 0 1-2.472 2.472m0-22.753a2.472 2.472 0 1 1 2.472-2.472a2.465 2.465 0 0 1-2.472 2.472");
}

.eo0btgbbw {
  d: path("m4.943 21.794l.587-1.017l11.327 6.54l-.587 1.017zm9.84-17.046l.588-1.016l11.327 6.54l-.587 1.017z");
}

.h05_2xyet {
  d: path("M4.494 21.135h22.647v1.174H4.494z");
}

.hnxam3hpc {
  d: path("m4.946 10.27l11.327-6.54l.587 1.016l-11.327 6.54z");
}

.i-9pad8hx {
  d: path("M5.393 9.49h1.174v13.081H5.393zm19.684 0h1.174v13.081h-1.174z");
}

.k0r74sbhn {
  fill: var(--svg-color--e10098, #e10098);
}

.n1mwg99iy {
  d: path("m15.559 26.95l9.85-5.688l.514.888l-9.852 5.688z");
}

.ud1xn2bif {
  d: path("M4.728 22.702L16.05 3.09l1.017.586L5.745 23.289z");
}

.w0__54bal {
  d: path("m14.579 3.678l1.016-.587l11.323 19.612l-1.016.586z");
}
</style><g class="k0r74sbhn"><path class="ud1xn2bif"/><path class="h05_2xyet"/><path class="eo0btgbbw"/><path class="hnxam3hpc"/><path class="w0__54bal"/><path class="i-9pad8hx"/><path class="n1mwg99iy"/><path class="d0hfam83t"/></g>`,
		"fallback": "vscode-icons:file-type-graphql",
	});
}

export default Component;
